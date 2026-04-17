async function test() {
  try {
    const formData = new FormData();
    formData.append('username', 'testing_user_500');
    formData.append('password', '1234');
    
    const res = await fetch('http://127.0.0.1:5000/api/auth/register', {
      method: 'POST',
      body: formData
    });
    const text = await res.text();
    console.log("Status:", res.status);
    console.log("Response:", text);
  } catch (err) {
    console.error(err);
  }
}
test();
