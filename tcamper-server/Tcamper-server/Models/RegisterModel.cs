using System.ComponentModel.DataAnnotations;

namespace Tcamper_server.Models
{
    public class RegisterModel
    {
        [Required(ErrorMessage = "Vui lòng nhập tên của bạn")]
        public string Name { get; set; }

        [Required(ErrorMessage = "Vui lòng nhập email của bạn")]
        [EmailAddress(ErrorMessage = "Email của bạn không hợp lệ")]
        public string Email { get; set; }

        [Required(ErrorMessage = "Vui lòng nhập mật khẩu")]
        [StringLength(40, MinimumLength = 8, ErrorMessage = "Độ dài mật khẩu phải từ 8 đến 40 ký tự")]
        [DataType(DataType.Password)]
        [Compare("ConfirmPassword", ErrorMessage = "Xác nhận mật khẩu không trùng khớp")]
        public string Password { get; set; }

        [Required(ErrorMessage = "Vui lòng xác nhận mật khẩu")]
        [DataType(DataType.Password)]
        [Display(Name = "Confirm Password")]
        public string ConfirmPassword { get; set; }
        [Display(Name = "Bạn là người săn vé hộ ?")]
        public bool IsCamper { get; set; }
    }
}
