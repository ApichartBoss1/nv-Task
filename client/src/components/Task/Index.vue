<template>

    <div class="container">

        <h1>Task Manager</h1>

        <router-link :to="{ name: 'task-create' }">
            <button class="btn-create">
                + Create Task
            </button>
        </router-link>

        <br><br>

        <table>

            <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Action</th>
            </tr>

            <tr v-for="task in tasks" :key="task.id">

                <td>{{ task.id }}</td>
                <td>{{ task.title }}</td>

                <td>

                    <router-link :to="{ name: 'task', params: { taskId: task.id } }">
                        <button class="btn-view">View</button>
                    </router-link>

                    <router-link :to="{ name: 'task-edit', params: { taskId: task.id } }">
                        <button class="btn-edit">Edit</button>
                    </router-link>

                    <button class="btn-delete" @click="deleteTask(task.id)">
                        Delete
                    </button>

                </td>

            </tr>

        </table>

    </div>

</template>

<script>

import axios from "axios"

export default {

    data() {
        return {
            tasks: []
        }
    },

    async created() {

        const res = await axios.get("http://localhost:8081/tasks")

        this.tasks = res.data

    },

    methods: {

        async deleteTask(id) {

            if (confirm("Want to delete?")) {

                await axios.delete("http://localhost:8081/task/" + id)

                const res = await axios.get("http://localhost:8081/tasks")

                this.tasks = res.data

            }

        }

    }

}

</script>