namespace Tcamper_server.Services
{
    public interface IEmailService
    {
        Task SendEmailAsync(string toEmail, string confirmationLink);
        Task VerifyEmailAddressAsync(string toEmail);
        Task SendEmailAsync(string toEmail, string subject, string htmlBody, string textBody);
        Task<bool> IsEmailVerifiedAsync(string email);
    }
}
