const admin = { username: "admin123", role: "Administrator", isActive: true };
const manager = { username: "manager456", role: "Manager", isActive: true };
const member = { username: "member789", role: "Member", isActive: false };

function auth(place) {
  if (this.isActive === false) {
    console.log("Access denied");
    return;
  }

  if (this.role === "Administrator") {
    console.log(
      `Username: ${this.username}\nRole: ${this.role}\nLogin Location: ${place}\nAccess Granted: Full Access\n  `,
    );
  } else if (this.role === "Manager") {
    console.log(
      `Username: ${this.username}\nRole: ${this.role}\nLogin Location: ${place}\nAccess Granted: Full Access\n  `,
    );
  } else {
    console.log(
      `Username: ${this.username}\nRole: ${this.role}\nLogin Location: ${place}\nAccess Granted: Full Access\n  `,
    );
  }
}

auth.call(admin, "Manila");

auth.apply(manager, ["Baguio"]);

const authLog = auth.bind(member, "Caloocan");
authLog();
