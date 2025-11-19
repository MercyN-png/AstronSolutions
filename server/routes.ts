import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      console.log("New contact submission:", {
        id: submission.id,
        name: submission.name,
        email: submission.email,
        serviceInterest: submission.serviceInterest,
        submittedAt: submission.submittedAt,
      });

      // TODO: Email notification integration
      // In production, implement email notification here using a service like Nodemailer
      // Example: await sendEmail({ to: 'info@astroncomputers.com', subject: 'New Contact Form Submission', ... })
      // Requires SMTP credentials or email service API keys to be configured

      res.status(201).json({
        success: true,
        message: "Thank you for your message! We'll get back to you within 24 hours.",
        id: submission.id,
      });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      } else {
        console.error("Error processing contact submission:", error);
        res.status(500).json({
          success: false,
          message: "An error occurred while processing your request. Please try again later.",
        });
      }
    }
  });

  app.get("/api/contact/submissions", async (_req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error("Error fetching contact submissions:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred while fetching submissions.",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
