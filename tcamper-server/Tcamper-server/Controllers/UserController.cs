using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Tcamper_server.Services;

namespace Tcamper_server.Controllers
{
    [Route("api/v1/user")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;

        public UserController(IUserService userService)
        {
            _userService = userService;
        }
        [HttpGet("campers")]
        public async Task<IActionResult> GetCampersAsync() 
        { 
            var res = await _userService.GetAllCamperAsync();
            return Ok(res);
        }
        [HttpGet("{userId}")]
        public async Task<IActionResult> GetUserByIdAsync(string userId)
        {
            var res = await _userService.GetUserByIdAsync(userId);
            return Ok(res);
        }
    }
}
