
from flask import Flask, request, jsonify

app = Flask(__name__)

# Temporary storage for tasks
tasks = []

# GET API - Retrieve all tasks
@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    return jsonify(tasks)


# POST API - Add a new task
@app.route("/api/tasks", methods=["POST"])
def add_task():

    data = request.get_json()

    if not data or not data.get("text"):
        return jsonify({"error": "Task text is required"}), 400

    new_task = {
        "id": len(tasks) + 1,
        "text": data["text"],
        "completed": False
    }

    tasks.append(new_task)

    return jsonify({
        "message": "Task added successfully!",
        "task": new_task
    }), 201




# PUT API - Update task completion status
@app.route("/api/tasks/<int:task_id>", methods=["PUT"])
def update_task(task_id):

    for task in tasks:

        if task["id"] == task_id:

            data = request.get_json()

            task["completed"] = data["completed"]

            return jsonify({
                "message": "Task updated successfully!",
                "task": task
            })

    return jsonify({"error": "Task not found"}), 404


# DELETE API - Delete a task
@app.route("/api/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):

    for task in tasks:

        if task["id"] == task_id:

            tasks.remove(task)

            return jsonify({
                "message": "Task deleted successfully!"
            })

    return jsonify({"error": "Task not found"}), 404
if __name__ == "__main__":
    app.run(debug=True)
