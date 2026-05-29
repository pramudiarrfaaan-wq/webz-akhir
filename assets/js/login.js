document
  .getElementById("loginForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Validasi field kosong
    if (!username || !password) {
      Swal.fire({
        icon: "warning",
        title: "Oops!",
        text: "Username dan Password harus diisi!",
        confirmButtonColor: "#1a7a5e",
      });
      return;
    }

    const res = await fetch(
      "https://herisusanta.my.id/javalogin/api/auth.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `action=login&username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`,
      },
    );

    const data = await res.json();

    if (data.status === "success") {
      localStorage.setItem("username", data.username);
      localStorage.setItem("role", data.role);

      // Tentukan redirect berdasarkan role
      const redirectUrl =
        data.role === "admin" ? "../../dashboard.html" : "index.html";

      Swal.fire({
        icon: "success",
        title: "Login Berhasil!",
        text: `Selamat datang, ${data.username}!`,
        confirmButtonColor: "#1a7a5e",
        confirmButtonText: "Lanjutkan",
        timer: 2000,
        timerProgressBar: true,
      }).then(() => {
        window.location.href = redirectUrl;
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Login Gagal!",
        text: "Username atau Password salah, silahkan coba lagi.",
        confirmButtonColor: "#e74c3c",
      });
    }
  });
