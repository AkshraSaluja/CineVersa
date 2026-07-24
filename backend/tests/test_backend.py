import unittest

from fastapi.testclient import TestClient

from main import app


class BackendApiTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def test_health_endpoint(self):
        response = self.client.get('/health')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['status'], 'ok')

    def test_recommend_endpoint_returns_movies(self):
        response = self.client.post('/recommend', json={
            'genres': ['sci-fi', 'action'],
            'moods': ['mind-bending']
        })
        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertIn('movies', payload)
        self.assertGreaterEqual(len(payload['movies']), 1)
        first = payload['movies'][0]
        self.assertIn('title', first)
        self.assertIn('rating', first)
        self.assertIn('year', first)


if __name__ == '__main__':
    unittest.main()
