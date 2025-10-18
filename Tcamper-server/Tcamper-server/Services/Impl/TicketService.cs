using AutoMapper;
using System.Threading.Tasks;
using Tcamper_server.Entities;
using Tcamper_server.Models;
using Tcamper_server.Repositories;

namespace Tcamper_server.Services.Impl
{
    public class TicketService : ITicketService
    {
        private readonly IMapper _mapper;
        private readonly ITicketRepository ticketRepository;

        public TicketService(IMapper mapper, ITicketRepository ticketRepository)
        {
            _mapper = mapper;
            this.ticketRepository = ticketRepository;
        }

        public async Task<IEnumerable<TicketModel>> GetTicketsByIdAsync(List<string> ids)
        {
            var res = new List<TicketModel>();
            foreach (var id in ids)
            {
                var entity = await ticketRepository.GetTicketById(id);
                res.Add(_mapper.Map<TicketModel>(entity));
            }
            return res;
        }
    }
}
