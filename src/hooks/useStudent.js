import axios from 'axios';
import { useState } from 'react';
import { faker } from '@faker-js/faker';

const BASE_URL = 'http://localhost:3000'; 

export function useStudent() {
  const [students, setStudents] = useState([]);

  async function getAllStudents() {
    try {
      const { data } = await axios.get(`${BASE_URL}/students/`);
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  }

  async function getStudentsWithGraduationInfo() {
    try {
      const { data } = await axios.get(`${BASE_URL}/students/v2/`);
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students with graduation info:", error);
    }
  }

  async function createStudent() {
    try {
      const { data } = await axios.post(`${BASE_URL}/students/v3/`, {
        firstName: faker.person.firstName(),
        middleName: faker.person.middleName(),
        lastName: faker.person.lastName()
      });
      setStudents(prev => [...prev, data]);
    } catch (error) {
      console.error("Error creating student:", error);
    }
  }

  async function deleteStudent(id) {
    try {
      await axios.delete(`${BASE_URL}/students/${id}`);
      setStudents(prev => prev.filter(student => student.id !== id));
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  }

  return {
    students,
    getAllStudents,
    getStudentsWithGraduationInfo,
    createStudent,
    deleteStudent,
  };
}
