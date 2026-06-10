def test_register_user(client):
    response = client.post(
        "/auth/register",
        json={
            "full_name": "Asha Mehta",
            "email": "asha@example.com",
            "password": "password123",
        },
    )

    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "asha@example.com"
    assert data["full_name"] == "Asha Mehta"
    assert "id" in data


def test_register_duplicate_email(client):
    payload = {
        "full_name": "Asha Mehta",
        "email": "asha@example.com",
        "password": "password123",
    }

    assert client.post("/auth/register", json=payload).status_code == 201
    response = client.post("/auth/register", json=payload)

    assert response.status_code == 409
    assert response.json()["detail"] == "Email address is already registered"


def test_login_user(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Asha Mehta",
            "email": "asha@example.com",
            "password": "password123",
        },
    )

    response = client.post(
        "/auth/login",
        json={"email": "asha@example.com", "password": "password123"},
    )

    assert response.status_code == 200
    assert response.json()["token_type"] == "bearer"
    assert "access_token" in response.json()
