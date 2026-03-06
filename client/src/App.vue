<template>

  <div>

    <nav class="navbar">

      <router-link to="/blogs">Blogs</router-link>
      <router-link to="/users">Users</router-link>
      <router-link to="/tasks">Tasks</router-link>
      <router-link to="/login">Login</router-link>

    </nav>

    <router-view />

  </div>

</template>

<style>
.navbar {
  background: #2f3542;
  padding: 15px;
  display: flex;
  gap: 20px;
}

.navbar a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}

.navbar a:hover {
  color: #70a1ff;
}
</style>