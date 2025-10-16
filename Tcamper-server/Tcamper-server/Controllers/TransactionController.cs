using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Tcamper_server.Services;

namespace Tcamper_server.Controllers
{
    [Route("api/v1/transaction")]
    [ApiController]
    public class TransactionController : ControllerBase
    {
        private readonly ITransactionService _transactionService;

        public TransactionController(ITransactionService transactionService)
        {
            _transactionService = transactionService;
        }

        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetTransactionsByUserIdAsync(string userId)
        {
            var res = await _transactionService.GetTransactionsByUserIdAsync(userId, "");
            return Ok(res);
        }
        [HttpGet("code/{code}")]
        public async Task<IActionResult> GetTransactionsByCodeAsync(long code)
        {
            var res = await _transactionService.GetTransactionByCodeAsync(code);
            return Ok(res);
        }
    }
}
