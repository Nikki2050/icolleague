document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const btn = document.querySelector('.login-btn');

    // Simple UI loading state
    const originalText = btn.innerText;
    btn.innerText = 'Signing in...';
    btn.disabled = true;

    try {
        const res = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            // Save user info
            localStorage.setItem('user', JSON.stringify(data.user));
            // Redirect
            window.location.href = '/';
        } else {
            alert(data.error || 'Login failed');
            btn.innerText = originalText;
            btn.disabled = false;
        }
    } catch (err) {
        console.error(err);
        alert('An error occurred. Please try again.');
        btn.innerText = originalText;
        btn.disabled = false;
    }
});
