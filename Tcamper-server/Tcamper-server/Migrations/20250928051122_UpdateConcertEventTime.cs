using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Tcamper_server.Migrations
{
    /// <inheritdoc />
    public partial class UpdateConcertEventTime : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "00b54f57-e01a-4cf6-a45f-84aeb4818da8");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "28286968-1b36-46da-8cdb-a834437a7c74");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "3c544563-d372-45ba-a11d-44004445915d");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "4c484539-a221-4cbb-b79f-5717b52bcba6");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "579c2a59-96ac-405d-8832-78150f191e87");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "62dc9017-9d5f-4eb3-b994-9121cb3e7168");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "81b0e815-162b-48e3-95ea-2887e977b73d");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "8e4f69af-fb5c-419e-81b9-996bbc019a3f");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "92a45640-fbf3-4bb9-9e20-785f07a57007");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "99956b73-6392-45ec-83ac-8425412cd304");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "9ef4d626-1200-41f3-b758-f0f3da4b5aa8");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "b5794568-e9bd-4166-b986-340d2c16866e");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "b91d5ea6-e927-4592-9c6f-a7974f4e3e9f");

            migrationBuilder.DeleteData(
                table: "Tickets",
                keyColumn: "Id",
                keyValue: "bb7d5f0a-a660-4a21-86a5-03a006909356");

            migrationBuilder.AddColumn<DateTime>(
                name: "EventOpenTime",
                table: "Concerts",
                type: "timestamp with time zone",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "EventOpenTime",
                table: "Concerts");

            migrationBuilder.InsertData(
                table: "Tickets",
                columns: new[] { "Id", "ConcertId", "CreatedAt", "MetadataJson", "NameSeat", "Price", "PriorityOrder", "TypeSeat", "UpdatedAt" },
                values: new object[,]
                {
                    { "00b54f57-e01a-4cf6-a45f-84aeb4818da8", "49cf5ac1-9775-4cc5-a158-25cd1cb67948", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1450), null, "XOAY XỜ", 1500000m, 3, 0, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1451) },
                    { "28286968-1b36-46da-8cdb-a834437a7c74", "51d62d05-705b-488c-9bb4-86dbdb23cb7e", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1464), null, "XOAY DỌC", 1000000m, 1, 0, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1465) },
                    { "3c544563-d372-45ba-a11d-44004445915d", "51d62d05-705b-488c-9bb4-86dbdb23cb7e", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1527), null, "XOAY ĐỀU", 2000000m, 7, 1, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1527) },
                    { "4c484539-a221-4cbb-b79f-5717b52bcba6", "49cf5ac1-9775-4cc5-a158-25cd1cb67948", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1459), null, "XOAY TRÒN", 2500000m, 6, 1, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1460) },
                    { "579c2a59-96ac-405d-8832-78150f191e87", "51d62d05-705b-488c-9bb4-86dbdb23cb7ee", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1478), null, "XOAY XỜ", 1000000m, 3, 0, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1478) },
                    { "62dc9017-9d5f-4eb3-b994-9121cb3e7168", "49cf5ac1-9775-4cc5-a158-25cd1cb67948", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1462), null, "XOAY ĐỀU", 2500000m, 7, 1, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1462) },
                    { "81b0e815-162b-48e3-95ea-2887e977b73d", "51d62d05-705b-488c-9bb4-86dbdb23cb7e", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1524), null, "XOAY TRÒN", 2500000m, 6, 1, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1524) },
                    { "8e4f69af-fb5c-419e-81b9-996bbc019a3f", "49cf5ac1-9775-4cc5-a158-25cd1cb67948", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1447), null, "XOAY TÍT MÙ", 1800000m, 2, 0, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1447) },
                    { "92a45640-fbf3-4bb9-9e20-785f07a57007", "49cf5ac1-9775-4cc5-a158-25cd1cb67948", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1453), null, "XOAY NGANG", 2500000m, 4, 1, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1453) },
                    { "99956b73-6392-45ec-83ac-8425412cd304", "51d62d05-705b-488c-9bb4-86dbdb23cb7e", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1482), null, "XOAY CHUYỂN", 2200000m, 5, 1, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1483) },
                    { "9ef4d626-1200-41f3-b758-f0f3da4b5aa8", "51d620d5-705b-488c-9bb4-86dbdb23cb7e", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1480), null, "XOAY NGANG", 2000000m, 4, 1, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1480) },
                    { "b5794568-e9bd-4166-b986-340d2c16866e", "51d62d05-705b-488c-9bb4-86dbdb23cb7e", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1475), null, "XOAY TÍT MÙ", 1500000m, 2, 0, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1476) },
                    { "b91d5ea6-e927-4592-9c6f-a7974f4e3e9f", "49cf5ac1-9775-4cc5-a158-25cd1cb67948", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1366), null, "XOAY DỌC", 1500000m, 1, 0, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1372) },
                    { "bb7d5f0a-a660-4a21-86a5-03a006909356", "49cf5ac1-9775-4cc5-a158-25cd1cb67948", new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1456), null, "XOAY CHUYỂN", 2000000m, 5, 1, new DateTime(2025, 9, 28, 11, 32, 20, 716, DateTimeKind.Utc).AddTicks(1457) }
                });
        }
    }
}
