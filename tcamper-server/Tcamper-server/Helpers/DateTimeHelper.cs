namespace Tcamper_server.Helpers
{
    public static class DateTimeHelper
    {
        private static TimeZoneInfo vnTimeZone = TimeZoneInfo.FindSystemTimeZoneById("SE Asia Standard Time");
        public static DateTime ConvertUtcToVNTime(DateTime dateTime)
        {
            return TimeZoneInfo.ConvertTimeFromUtc(dateTime, vnTimeZone);
        }
        public static string FormatDateTime(DateTime datetime)
        {
            return datetime.ToString("dd/MM/yyyy HH:mm:ss");
        }
    }
}
