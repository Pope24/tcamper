namespace Tcamper_server.Models
{
    public class PaymentModel
    {
        public string UserId { get; set; }
        public string BookingId { get; set; }
        public int Type { get; set; }
        public decimal Amount { get; set; }
        public string Description { get; set; }
    }
}