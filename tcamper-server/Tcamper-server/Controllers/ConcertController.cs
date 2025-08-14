using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Tcamper_server.Entities;
using Tcamper_server.Models;
using Tcamper_server.Services;

namespace Tcamper_server.Controllers
{
    [Route("api/v1/concert")]
    [ApiController]
    public class ConcertController : ControllerBase
    {
        private readonly IConcertService _concertService;

        public ConcertController(IConcertService concertService)
        {
            _concertService = concertService;
        }
        [HttpGet]
        public async Task<IActionResult> GetConcertsAsync()
        {
            var res = await _concertService.GetConcertsAsync();
            return res.Count() > 0 ? Ok(res) : NoContent();
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetConcertByIdAsync([FromRoute] string id)
        {
            var res = await _concertService.GetConcertByIdAsync(id);
            return res != null ? Ok(res) : NotFound();
        }
        [HttpPost]
        public async Task<IActionResult> AddConcertAsync([FromBody] ConcertModel model)
        {
            var entity = await _concertService.AddConcertAsync(model);
            return entity != null ? Accepted(entity) : BadRequest(model);
        }
    }
}
