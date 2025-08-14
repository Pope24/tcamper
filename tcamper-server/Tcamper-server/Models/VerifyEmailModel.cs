using System.ComponentModel.DataAnnotations;

namespace Tcamper_server.Models
{
    public class VerifyEmailModel
    {
        [Required(ErrorMessage = "Vui lòng nhập email để xác nhận")]
        [EmailAddress(ErrorMessage = "Email của bạn không hợp lệ")]
        public string Email { get; set; }
    }
}
