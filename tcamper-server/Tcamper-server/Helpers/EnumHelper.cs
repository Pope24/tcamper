using System.ComponentModel;
using System.Reflection;

namespace Tcamper_server.Helpers
{
    public static class EnumHelper
    {
        public static List<KeyValuePair<int, string>> ToKeyValueList<T>() where T : Enum
        {
            return Enum.GetValues(typeof(T))
                .Cast<T>()
                .Select(e => new KeyValuePair<int, string>(
                    Convert.ToInt32(e),
                    e.GetType()
                     .GetField(e.ToString())?
                     .GetCustomAttribute<DescriptionAttribute>()?
                     .Description ?? e.ToString()
                ))
                .ToList();
        }
        public static string GetDescription<T>(T value) where T : Enum
        {
            return value.GetType()
                        .GetField(value.ToString())?
                        .GetCustomAttribute<DescriptionAttribute>()?
                        .Description ?? value.ToString();
        }
    }
}
