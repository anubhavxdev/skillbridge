<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Course;
use App\Models\JobPosting;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin Accounts
        User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@skillindia.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // Recruiter Accounts
        $recruiter1 = User::factory()->create([
            'name' => 'Tech Corp HR',
            'email' => 'hr@techcorp.com',
            'password' => Hash::make('password'),
            'role' => 'recruiter',
        ]);

        $recruiter2 = User::factory()->create([
            'name' => 'Global Systems Recruiting',
            'email' => 'careers@globalsys.com',
            'password' => Hash::make('password'),
            'role' => 'recruiter',
        ]);

        // Student Accounts
        User::factory()->create([
            'name' => 'John Doe',
            'email' => 'student@example.com',
            'password' => Hash::make('password'),
            'role' => 'student',
            'skills' => json_encode(['React', 'Laravel', 'JavaScript', 'Tailwind CSS']),
        ]);

        User::factory()->create([
            'name' => 'Riya Sharma',
            'email' => 'riya.sharma@example.com',
            'password' => Hash::make('password'),
            'role' => 'student',
            'skills' => json_encode(['React', 'TypeScript', 'Tailwind CSS', 'Figma']),
        ]);

        User::factory()->create([
            'name' => 'Amit Patel',
            'email' => 'amit.patel@example.com',
            'password' => Hash::make('password'),
            'role' => 'student',
            'skills' => json_encode(['Python', 'Django', 'AWS', 'MySQL', 'Cloud Computing']),
        ]);

        User::factory()->create([
            'name' => 'Neha Gupta',
            'email' => 'neha.gupta@example.com',
            'password' => Hash::make('password'),
            'role' => 'student',
            'skills' => json_encode(['Figma', 'UI/UX Design', 'Adobe XD', 'HTML', 'CSS']),
        ]);

        // Courses (Skill India Certified)
        Course::create([
            'title' => 'Advanced React Architecture',
            'description' => 'Master custom hooks, performance tuning, and scalable React application design.',
            'category' => 'Software Development',
            'thumbnail' => 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60',
            'video_url' => 'https://www.youtube.com/embed/w7ejDZ8SWv8',
            'created_by' => 1,
        ]);

        Course::create([
            'title' => 'Python for Data Engineering',
            'description' => 'Learn ETL pipelines, database operations, and scalable backend services using Python.',
            'category' => 'Data Analytics',
            'thumbnail' => 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60',
            'video_url' => 'https://www.youtube.com/embed/rfscVS0vtbw',
            'created_by' => 1,
        ]);

        Course::create([
            'title' => 'NSDC AWS Cloud Practitioner',
            'description' => 'Get certified in AWS fundamentals, core services, IAM security, and billing metrics.',
            'category' => 'Cloud Computing',
            'thumbnail' => 'https://images.unsplash.com/photo-1484417894907-623942c8ea29?w=800&auto=format&fit=crop&q=60',
            'video_url' => 'https://www.youtube.com/embed/SOTamWGuqZM',
            'created_by' => 1,
        ]);

        Course::create([
            'title' => 'UI/UX Design Masterclass',
            'description' => 'Understand design frameworks, component states, wireframes, and responsive user flows in Figma.',
            'category' => 'UI/UX Design',
            'thumbnail' => 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop&q=60',
            'video_url' => 'https://www.youtube.com/embed/c9Wg6Ry_OMY',
            'created_by' => 1,
        ]);

        Course::create([
            'title' => 'Full-Stack Laravel REST APIs',
            'description' => 'Build bulletproof REST APIs, middleware filters, database relations, and secure Sanctum auth layers.',
            'category' => 'Software Development',
            'thumbnail' => 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60',
            'video_url' => 'https://www.youtube.com/embed/MYyJ4HPc6hc',
            'created_by' => 1,
        ]);

        // Open Job Postings
        JobPosting::create([
            'recruiter_id' => $recruiter1->id,
            'title' => 'Full Stack Developer',
            'description' => 'Looking for a generalist engineer with deep expertise in building API integrations and rich user interfaces.',
            'required_skills' => 'React, Laravel, JavaScript, Tailwind CSS',
            'location' => 'Remote',
            'salary' => '$80,000 - $120,000',
            'status' => 'open',
        ]);

        JobPosting::create([
            'recruiter_id' => $recruiter1->id,
            'title' => 'Frontend Engineer',
            'description' => 'Collaborate on our core design system and build responsive UI elements using React and Tailwind CSS.',
            'required_skills' => 'React, TypeScript, Tailwind CSS',
            'location' => 'Remote',
            'salary' => '$90,000 - $130,000',
            'status' => 'open',
        ]);

        JobPosting::create([
            'recruiter_id' => $recruiter1->id,
            'title' => 'UI/UX Designer',
            'description' => 'Work closely with product managers to map user journeys and create high-fidelity specifications in Figma.',
            'required_skills' => 'Figma, UI/UX Design, Adobe XD',
            'location' => 'New York, NY',
            'salary' => '$70,000 - $95,000',
            'status' => 'open',
        ]);

        JobPosting::create([
            'recruiter_id' => $recruiter2->id,
            'title' => 'Cloud Solutions Architect',
            'description' => 'Design robust IAM infrastructures, autoscaling server setups, and secure billing alerts on Amazon Web Services.',
            'required_skills' => 'AWS, Cloud Computing, Python',
            'location' => 'Remote',
            'salary' => '$120,000 - $160,000',
            'status' => 'open',
        ]);

        JobPosting::create([
            'recruiter_id' => $recruiter2->id,
            'title' => 'Database Reliability Engineer',
            'description' => 'Optimize queries, manage storage backups, and coordinate database replica servers.',
            'required_skills' => 'MySQL, Python, Cloud Computing',
            'location' => 'San Francisco, CA',
            'salary' => '$100,000 - $145,000',
            'status' => 'open',
        ]);
    }
}
