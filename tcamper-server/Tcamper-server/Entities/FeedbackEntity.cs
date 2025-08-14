using Tcamper_server.Bases;

namespace Tcamper_server.Entities
{
    public class FeedbackEntity : BaseEntity
    {
        public string Id { get; set; }
        public string FeedbackerId { get; set; }
        public UserEntity? Feedbacker { get; set; }
        public string RespondentId { get; set; }
        public UserEntity? Respondent { get; set; }
        public string BookingId { get; set; }
        public BookingEntity? Booking { get; set; }
        public string Message { get; set; }
        public int Rate { get; set; }
    }
}
