<template>

    <div class="container">

        <h2>Edit Task</h2>

        <form @submit.prevent="updateTask">

            <label>Title</label>
            <input v-model="task.title">

            <br><br>

            <button class="btn-edit">
                Update
            </button>

        </form>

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

    },

    methods: {

        async updateTask() {

            await axios.put("http://localhost:8081/task/" + this.$route.params.taskId, this.task)

            this.$router.push({ name: "tasks" })

        }

    }

}

</script>