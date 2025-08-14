using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Tcamper_server.Migrations
{
    /// <inheritdoc />
    public partial class AlterConcertEntityv2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "StatusConcert",
                table: "Concerts",
                type: "integer",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "StatusConcert",
                table: "Concerts");
        }
    }
}
