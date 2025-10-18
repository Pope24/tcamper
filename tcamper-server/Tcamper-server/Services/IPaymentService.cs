namespace Tcamper_server.Services
{
    public interface IPaymentService
    {
        Task<string> CreatePaymentLinkOS(string userId, string? bookingId, int type, decimal amount, string description);
    }
}
