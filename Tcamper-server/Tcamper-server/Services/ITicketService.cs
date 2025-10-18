using Tcamper_server.Entities;
using Tcamper_server.Models;

namespace Tcamper_server.Services
{
    public interface ITicketService
    {
        public Task<IEnumerable<TicketModel>> GetTicketsByIdAsync(List<string> id);
    }
}
