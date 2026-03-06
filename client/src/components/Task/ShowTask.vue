<template>

    <div class="container">

        <h2>Task Detail</h2>

        <div class="card">

            <p><b>ID:</b> {{ task.id }}</p>
            <p><b>Title:</b> {{ task.title }}</p>

        </div>

    </div>

</template>

<script>

import axios from "axios"

export default {

    data() {
        return {
            task: {}
        }
    },

    async created() {

        const res = await axios.get("http://localhost:8081/task/" + this.$route.params.taskId)

        this.task = res.data

    }

}

</script>

<style>
.card {
    background: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    width: 400px;
}
</style>