<template>

    <div class="container">

        <h2>Create Task</h2>

        <form @submit.prevent="createTask">

            <label>Title</label>
            <input v-model="task.title" />

            <br><br>

            <button class="btn-create">
                Create
            </button>

        </form>

    </div>

</template>

<script>

import axios from "axios"

export default {

    data() {
        return {
            task: {
                title: ""
            }
        }
    },

    methods: {

        async createTask() {

            await axios.post("http://localhost:8081/task", this.task)

            this.$router.push({ name: "tasks" })

        }

    }

}

</script>