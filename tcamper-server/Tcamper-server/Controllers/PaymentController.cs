using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Tcamper_server.Models;
using Tcamper_server.Services;

namespace Tcamper_server.Controllers
{
    [Route("api/v1/payment")]
    [ApiController]
    public class PaymentController : ControllerBase
    {
        private readonly IPaymentService _paymentService;

        public PaymentController(IPaymentService paymentService)
        {
            _paymentService = paymentService;
        }

        [HttpPost]
        public async Task<IActionResult> CreatePaymentLink([FromBody]PaymentModel model)
        {
            var paymentLink = await _paymentService.CreatePaymentLinkOS(model.UserId, model.BookingId, model.Type, model.Amount, model.Description);
            return Ok(paymentLink);
        }
    }
}
