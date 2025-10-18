using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Tcamper_server.Services;
using Tcamper_server.Services.Impl;

namespace Tcamper_server.Controllers
{
    [Route("api/v1/ticket")]
    [ApiController]
    public class TicketController : ControllerBase
    {
        private readonly ITicketService ticketService;

        public TicketController(ITicketService ticketService)
        {
            this.ticketService = ticketService;
        }
        [HttpPost]
        public async Task<IActionResult> GetTicketByIdAsync(List<string> ticketIds)
        {
            var tickets = await ticketService.GetTicketsByIdAsync(ticketIds);
            return Ok(tickets);
        }
    }
}
