using Tcamper_server.Bases;
using Tcamper_server.Enums;

namespace Tcamper_server.Entities
{
    public class BookingEntity : BaseEntity
    {
        public string? Id { get; set; }
        public List<string> TicketIds { get; set; } = new();
        public string CamperId { get; set; }
        public UserEntity? Camper { get; set; }
        public string OrdererId { get; set; }
        public UserEntity? Orderer { get; set; }
        public EStepBooking StepBooking { get; set; }
        public decimal TotalPrice { get; set; }
        public decimal FeeCamp { get; set; }
        public bool IsPaid { get; set; }
        public ICollection<ComplaintEntity>? Complaints { get; set; }
        public ICollection<FeedbackEntity>? Feedbacks { get; set; }
    }
}
