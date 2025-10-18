using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Tcamper_server.Migrations
{
    /// <inheritdoc />
    public partial class UpdateTicketIsFoH : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "IsFOH",
                table: "Tickets",
                type: "boolean",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsFOH",
                table: "Tickets");
        }
    }
}
