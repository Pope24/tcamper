using System.ComponentModel.DataAnnotations;

namespace Tcamper_server.Models
{
    public class ChangePasswordModel
    {
        [Required(ErrorMessage = "Vui lòng không để trống email")]
        [EmailAddress(ErrorMessage = "Email của bạn không hợp lệ")]
        public string Email { get; set; }

        [Required(ErrorMessage = "Vui lòng nhập mật khẩu mới")]
        [StringLength(40, MinimumLength = 8, ErrorMessage = "Độ dài mật khẩu phải từ 8 đến 40 ký tự")]
        [DataType(DataType.Password)]
        [Display(Name = "New Password")]
        [Compare("ConfirmNewPassword", ErrorMessage = "Xác nhận mật khẩu không trùng khớp")]
        public string NewPassword { get; set; }

        [Required(ErrorMessage = "Vui lòng xác nhận mật khẩu")]
        [DataType(DataType.Password)]
        [Display(Name = "Confirm New Password")]
        public string ConfirmNewPassword { get; set; }
    }
}
