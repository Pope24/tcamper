using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Tcamper_server.Entities;
using Tcamper_server.Enums;
using Tcamper_server.Models;
using Tcamper_server.Services;

namespace Tcamper_server.Controllers
{
    [ApiController]
    [Route("api/v1/auth")]
    public class AuthController : ControllerBase
    {
        private readonly SignInManager<UserEntity> signInManager;
        private readonly UserManager<UserEntity> userManager;
        private readonly IEmailService emailService;
        private readonly ILogger<AuthController> logger;

        public AuthController(
            SignInManager<UserEntity> signInManager,
            IEmailService emailService,
            UserManager<UserEntity> userManager,
            ILogger<AuthController> logger)
        {
            this.signInManager = signInManager;
            this.emailService = emailService;
            this.userManager = userManager;
            this.logger = logger;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginModel model)
        {
            try
            {
                logger.LogInformation(
                    "Received login attempt - Email: {Email}, Password provided: {HasPassword}, RememberMe: {RememberMe}",
                    model?.Email,
                    !string.IsNullOrEmpty(model?.Password),
                    model?.RememberMe);

                var result = await signInManager.PasswordSignInAsync(
                    model.Email,
                    model.Password,
                    model.RememberMe,
                    lockoutOnFailure: false);

                if (result.Succeeded)
                {
                    logger.LogInformation("User {Email} logged in successfully", model.Email);
                    var user = await userManager.FindByEmailAsync(model.Email.ToUpper());

                    if (user == null)
                    {
                        logger.LogWarning("User not found after successful login");
                        return BadRequest(new { message = "Login failed. Please try again." });
                    }

                    // Xóa claims cũ và thêm claims mới
                    await signInManager.SignOutAsync();
                    var existingClaims = await userManager.GetClaimsAsync(user);
                    if (existingClaims.Any())
                    {
                        await userManager.RemoveClaimsAsync(user, existingClaims);
                    }

                    var claims = new List<Claim>
                    {
                        new Claim(ClaimTypes.Role, user.Role.ToString()),
                        new Claim("UserRole", user.Role.ToString()),
                        new Claim("UserId", user.Id),
                        new Claim("UserEmail", user.Email),
                        new Claim("UserDisplayName", user.DisplayName)
                    };
                    await userManager.AddClaimsAsync(user, claims);
                    await signInManager.SignInAsync(user, model.RememberMe);

                    // Kiểm tra email xác thực
                    if (!user.EmailConfirmed || user.Status == EUserStatus.Inactive)
                    {
                        if (await emailService.IsEmailVerifiedAsync(user.Email))
                        {
                            user.EmailConfirmed = true;
                            user.Status = EUserStatus.Active;
                            await userManager.UpdateAsync(user);
                        }
                        else
                        {
                            logger.LogWarning("User {Email} account not active", model.Email);
                            await emailService.VerifyEmailAddressAsync(user.Email);
                            return BadRequest(new { message = "Your account is not active. Please check your email to verify your account." });
                        }
                    }

                    return Ok(new
                    {
                        message = "Login successful",
                        role = user.Role.ToString(),
                        diplayName = user.DisplayName,
                        id = user.Id,
                        avatar = user.Avatar,
                        email = user.Email,
                        user.Balance,
                        redirectUrl = user.Role == ERole.Admin ? "/Admin/Dashboard" : "/Home"
                    });
                }

                if (result.IsLockedOut)
                {
                    logger.LogWarning("User {Email} account locked out", model.Email);
                    return BadRequest(new { message = "Account locked out. Please try again later." });
                }

                logger.LogWarning("Invalid login attempt for user {Email}", model.Email);
                return BadRequest(new { message = "Invalid login attempt. Please check your email and password." });
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Error during login attempt");
                return StatusCode(500, new { message = "An error occurred during login. Please try again." });
            }
        }
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = new UserEntity()
            {
                DisplayName = model.Name,
                Email = model.Email,
                UserName = model.Email,
                Role = model.IsCamper ? ERole.Camper : ERole.Customer
            };

            var res = await userManager.CreateAsync(user, model.Password);
            if (res.Succeeded)
            {
                await emailService.VerifyEmailAddressAsync(user.Email);
                return Ok(new { message = "Registration successful. Please check your email to verify your account." });
            }

            var errors = res.Errors.Select(e => e.Description).ToList();
            return BadRequest(new { message = "Registration failed", errors });
        }
        [HttpPost("verify-email")]
        public async Task<IActionResult> VerifyEmail([FromBody] VerifyEmailModel model)
        {
            var user = await userManager.FindByEmailAsync(model.Email.ToUpper());
            if (user == null)
                return BadRequest(new { message = "Email does not exist" });

            var token = await userManager.GenerateEmailConfirmationTokenAsync(user);
            var confirmationLink = Url.Action(
                "ChangePassword",
                "Auth",
                new { userId = user.Id, token },
                protocol: Request.Scheme);

            await emailService.SendEmailAsync(user.Email, confirmationLink);
            return Ok(new { message = "We sent a confirmation email. Please check your inbox." });
        }

        [HttpPost("change-password")]
        public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordModel model)
        {
            var user = await userManager.FindByEmailAsync(model.Email);
            if (user == null)
                return BadRequest(new { message = "User not found" });

            var result = await userManager.RemovePasswordAsync(user);
            if (!result.Succeeded)
                return BadRequest(new { errors = result.Errors.Select(e => e.Description) });

            var addPasswordResult = await userManager.AddPasswordAsync(user, model.NewPassword);
            if (!addPasswordResult.Succeeded)
                return BadRequest(new { errors = addPasswordResult.Errors.Select(e => e.Description) });

            return Ok(new { message = "Password changed successfully" });
        }
        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            await signInManager.SignOutAsync();
            return Ok(new { message = "Logged out successfully" });
        }
        //Forward from api verify email portal
        [HttpGet("change-password")]
        public async Task<IActionResult> GetChangePasswordInfo(string userId, string token)
        {
            if (string.IsNullOrEmpty(userId) || string.IsNullOrEmpty(token))
                return BadRequest("Can not find user ID or token.");

            var user = await userManager.FindByIdAsync(userId);
            if (user == null)
                return NotFound("Can not find user by ID.");

            return Ok(new { Email = user.Email });
        }
    }
}
