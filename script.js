 function toggleAuth(mode) {
  document.getElementById('loginForm').classList.toggle('hidden', mode !== 'login');
  document.getElementById('signupForm').classList.toggle('hidden', mode !== 'signup');
}

function signup() {
  const username = document.getElementById('signupUsername').value;
  const password = document.getElementById('signupPassword').value;
  const profilePicInput = document.getElementById('profilePicInput').files[0];

  if (!username || !password) {
    alert("Username and password are required.");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const profilePicData = e.target.result;

    localStorage.setItem('user', JSON.stringify({ username, password, profilePic: profilePicData }));
    alert("Signup successful! You can now login.");
    toggleAuth('login');
  };

  if (profilePicInput) {
    reader.readAsDataURL(profilePicInput);
  } else {
    localStorage.setItem('user', JSON.stringify({ username, password, profilePic: '' }));
    alert("Signup successful! You can now login.");
    toggleAuth('login');
  }
}
//log in .......
async function loginUser() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();

  if (res.ok) {
    localStorage.setItem("token", data.token);
    window.location.href = "index.html";
  } else {
    alert(data.message);
  }
}



function logout() {
  localStorage.removeItem('loggedIn');
  location.reload();
}

function showApp(userData) {
  document.getElementById('authSection').classList.add('hidden');
  document.getElementById('appSection').classList.remove('hidden');

  document.getElementById('usernameDisplay').textContent = userData.username;
  document.getElementById('profileImage').src = userData.profilePic || 'default.png';
}

function navigate(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.add('hidden'));
  document.getElementById(pageId).classList.remove('hidden');
}

window.onload = () => {
  const isLoggedIn = localStorage.getItem('loggedIn') === 'true';
  const userData = JSON.parse(localStorage.getItem('user'));

  if (isLoggedIn && userData) {
    showApp(userData);
  } else {
    toggleAuth('login');
    document.getElementById('authSection').classList.remove('hidden');
    document.getElementById('appSection').classList.add('hidden');
  }
};
function renderDealsSection() {
  const dealsRow = document.getElementById('dealsRow');
  const deals = [
    {
      title: 'Wireless Mouse',
      price: 499,
      image: 'https://m.media-amazon.com/images/I/61LtuGzXeaL._SL1500_.jpg'
    },
    {
      title: 'Noise Smartwatch',
      price: 1999,
      image: 'https://m.media-amazon.com/images/I/61mpMH5TzkL._SL1500_.jpg'
    },
    {
      title: 'Bluetooth Earbuds',
      price: 899,
      image: 'https://m.media-amazon.com/images/I/61+Q6Rh3OQL._SL1500_.jpg'
    },
    {
      title: 'LED Monitor',
      price: 7499,
      image: 'https://m.media-amazon.com/images/I/71kr3WAj1FL._SL1500_.jpg'
    }
  ];

  deals.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <h3>${product.title}</h3>
      <p>₹${product.price}</p>
      <button onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
    `;
    card.querySelector("button").onclick = () => addToCart(product);
    dealsRow.appendChild(card);
  });
}

// Call on load
window.onload = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user) {
    document.getElementById('usernameDisplay').innerText = user.username || 'User';
    document.getElementById('profileImage').src = user.profilePic || 'https://via.placeholder.com/32';
  }
  renderProducts(); // Your product section
  renderDealsSection(); // New deals row
  updateCartCount();
  navigate('home');
};
//add to cart
async function addToCart(product) {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:5000/api/cart/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify(product)
  });

  const data = await res.json();
  alert(data.message);
}
