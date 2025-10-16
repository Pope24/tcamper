using Tcamper_server.Bases;
using Tcamper_server.Enums;

namespace Tcamper_server.Entities
{
    public class TransactionEntity : BaseEntity
    {
        public string Id { get; set; }
        public string Code { get; set; }
        public string? BookingId { get; set; }
        public BookingEntity? Booking { get; set; }
        public string PayerId { get; set; }
        public UserEntity? Payer { get; set; }
        public decimal Total { get; set; }
        public EStatusTransaction Status { get; set; }
        public ETypeTransaction TypeTransaction { get; set; }
        public TransactionMetadata? Metadata { get; set; }
        public class TransactionMetadata
        {
            public string? BookingId { get; set; }
        }
    }
}
