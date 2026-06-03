using Microsoft.EntityFrameworkCore;
using Microsoft.Data.SqlClient;
using StudentEnrollment.API.Data;

var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("StudentEnrollmentDb");
var useInMemoryDatabase = false;

builder.Services.AddControllers();

if (CanConnectToSqlServer(connectionString))
{
    builder.Services.AddDbContext<StudentDbContext>(options =>
        options.UseSqlServer(connectionString));
}
else
{
    useInMemoryDatabase = true;
    builder.Services.AddDbContext<StudentDbContext>(options =>
        options.UseInMemoryDatabase("StudentEnrollmentDb"));
}

builder.Services.AddCors(options =>
    options.AddDefaultPolicy(policy =>
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod()));

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<StudentDbContext>();

    if (useInMemoryDatabase)
    {
        dbContext.Database.EnsureCreated();
        Console.WriteLine("SQL Server not available. Using in-memory database.");
    }
    else
    {
        dbContext.Database.Migrate();
    }
}

app.UseCors();

app.MapControllers();

app.Run();

static bool CanConnectToSqlServer(string? connectionString)
{
    if (string.IsNullOrWhiteSpace(connectionString))
    {
        return false;
    }

    try
    {
        using var connection = new SqlConnection(connectionString);
        connection.Open();
        return true;
    }
    catch
    {
        return false;
    }
}
