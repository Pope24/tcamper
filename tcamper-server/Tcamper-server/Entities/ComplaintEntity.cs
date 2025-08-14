using Tcamper_server.Bases;
using Tcamper_server.Enums;

namespace Tcamper_server.Entities
{
    public class ComplaintEntity : BaseEntity
    {
        public string Id { get; set; }
        public string ComplainerId { get; set; }
        public UserEntity? Complainer { get; set; }
        public string? AccusedUserId { get; set; }
        public UserEntity? AccusedUser { get; set; }
        public string BookingId { get; set; }
        public BookingEntity? Booking { get; set; }
        public ETypeComplaint TypeComplaint { get; set; }
        public string Description { get; set; }
        public bool IsApproved { get; set; }

    }
}
