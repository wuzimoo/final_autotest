import { test, expect } from '@playwright/test'

// Example tests
test('Отримання поста з id=1 через GET', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1')
  expect(response).toBeOK()

  const body = await response.json()
  expect(body).toMatchObject({ id: 1, userId: 1 })
  expect(typeof body.title).toBe('string')
  expect(body.title.length).toBeGreaterThan(0)
})

test('Створення нового поста через POST', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    headers: {
      'Content-type': 'application/json; charset=UTF-8'
    },
    data: {
      title: 'Мій тестовий пост',
      body: 'Це зміст мого запиту',
      userId: 1
    }
  })

  expect(response.status()).toBe(201)

  const body = await response.json()
  expect(body.title).toBe('Мій тестовий пост')
  expect(body.body).toBe('Це зміст мого запиту')
  expect(body.userId).toBe(1)
  expect(body).toHaveProperty('id')
})

// Self tasks
test('Валідація отримання списку постів через GET', async ({ request }) => {
  const response = await request.get('/posts')
  expect(response).toBeOK()

  const body = await response.json()
  expect(Array.isArray(body)).toBeTruthy()
  expect(body.length).toBeGreaterThan(0)
})

test('Створення ресурсу з повною перевіркою полів через POST', async ({ request }) => {
  const response = await request.post('/posts', {
    data: {
      title: 'API automation practice',
      body: 'Playwright POST validation body',
      userId: 7
    }
  })

  expect(response.status()).toBe(201)

  const body = await response.json()
  expect(body).toMatchObject({
    title: 'API automation practice',
    body: 'Playwright POST validation body',
    userId: 7
  })
  expect(body).toHaveProperty('id')
})

test('Негативний тест: ресурс не знайдено через GET', async ({ request }) => {
  const response = await request.get('/posts/9999')
  expect(response.status()).toBe(404)
  expect(response.ok()).toBeFalsy()
})

test('Видалення ресурсу та перевірка ідемпотентності через DELETE', async ({ request }) => {
  const firstResponse = await request.delete('/posts/1')
  expect(firstResponse.status()).toBe(200)

  const firstBody = await firstResponse.json()
  expect(firstBody).toEqual({})

  const secondResponse = await request.delete('/posts/1')
  expect(secondResponse.status()).toBe(200)

  const secondBody = await secondResponse.json()
  expect(secondBody).toEqual({})
})
