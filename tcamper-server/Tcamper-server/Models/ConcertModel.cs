using Tcamper_server.Bases;
using Tcamper_server.Entities;
using Tcamper_server.Enums;

namespace Tcamper_server.Models
{
    public class ConcertModel : BaseEntity
    {
        public string Id { get; set; }
        public string Title { get; set; }
        public EStatusConcert StatusConcert { get; set; }
        public string StatusConcertName { get; set; }
        public string Address { get; set; }
        public DateTime EventOpenTime { get; set; }
        public DateTime OpenTime { get; set; }
        public ECategoryConcert Category { get; set; }
        public string? CategoryName { get; set; }
        public ETypeConcert Type { get; set; }
        public string? TypeName { get; set; }
        public string Description { get; set; }
        public List<RegulationModel> Regulations { get; set; } = new();
        public string Organizer { get; set; }
        public string ImageUrl { get; set; }
        public ICollection<TicketModel>? Tickets { get; set; }
    }
    public class RegulationModel
    {
        public ERegulation Regulation { get; set; }
        public string Description { get; set; }
    }
}
