def test_create_task(client, auth_headers):
    response = client.post(
        "/tasks",
        headers=auth_headers,
        json={
            "title": "Complete assignment",
            "description": "Build the task management app",
            "completed": False,
        },
    )

    assert response.status_code == 201
    assert response.json()["title"] == "Complete assignment"


def test_update_task(client, auth_headers):
    created = client.post(
        "/tasks",
        headers=auth_headers,
        json={"title": "Draft README", "description": "", "completed": False},
    ).json()

    response = client.put(
        f"/tasks/{created['id']}",
        headers=auth_headers,
        json={"title": "Finalize README", "completed": True},
    )

    assert response.status_code == 200
    assert response.json()["title"] == "Finalize README"
    assert response.json()["completed"] is True


def test_delete_task(client, auth_headers):
    created = client.post(
        "/tasks",
        headers=auth_headers,
        json={"title": "Remove sample task", "description": "", "completed": False},
    ).json()

    delete_response = client.delete(f"/tasks/{created['id']}", headers=auth_headers)
    list_response = client.get("/tasks", headers=auth_headers)

    assert delete_response.status_code == 204
    assert list_response.json() == []
