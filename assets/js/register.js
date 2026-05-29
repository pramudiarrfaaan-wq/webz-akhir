document
  .getElementById("registerForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document
      .getElementById("confirmPassword")
      .value.trim();

    // Validasi password tidak sesuai
    if (password !== confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Password Tidak Sesuai!",
        text: "Password dan Confirm Password harus sama.",
        confirmButtonColor: "#e74c3c",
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
        body: `action=register&username=${encodeURIComponent(username)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
      },
    );

    const data = await res.json();

    if (data.status === "success") {
      Swal.fire({
        icon: "success",
        title: "Berhasil Daftar!",
        text: "Akun kamu berhasil dibuat. Silakan login.",
        confirmButtonColor: "#1a7a5e",
        confirmButtonText: "Login Sekarang",
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "login.html";
        }
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Gagal Daftar!",
        text: data.message || "Gagal registrasi, coba lagi.",
        confirmButtonColor: "#e74c3c",
      });
    }
  });
