"use client";

// Simple feedback action for useState implementation
export async function addFeedbackAction(_prevState, formData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const rating = formData.get('rating') ? Number(formData.get('rating')) : 5;
  const message = formData.get('message');

  if (!name || !email || !message) {
    return { error: 'Please fill all fields' };
  }

  const newFeedback = {
    id: Math.random().toString(36).substr(2, 9),
    name,
    email,
    rating,
    message,
    createdAt: new Date(),
  };

  return { success: true, feedback: newFeedback };
}
