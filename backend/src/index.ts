import express from 'express';
import cors from 'cors';
import { eq, ilike, or } from 'drizzle-orm';
import { db, initDb, savedContacts } from './db';
import { createContactSchema } from './validation';

const app = express();
const port = process.env.PORT || 4000;

app.use(
  cors({
    origin: 'http://localhost:5173',
  }),
);
app.use(express.json());

app.get('/api/contacts', async (req, res) => {
  try {
    const search = (req.query.search as string | undefined)?.trim();

    let results;
    if (search && search.length > 0) {
      const pattern = `%${search}%`;
      results = await db
        .select()
        .from(savedContacts)
        .where(
          or(
            ilike(savedContacts.name, pattern),
            ilike(savedContacts.company, pattern),
          ),
        )
        .orderBy(savedContacts.createdAt);
    } else {
      results = await db.select().from(savedContacts).orderBy(savedContacts.createdAt);
    }

    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch contacts' });
  }
});

app.post('/api/contacts', async (req, res) => {
  try {
    const parsed = createContactSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: parsed.error.flatten().fieldErrors,
      });
    }

    const [inserted] = await db
      .insert(savedContacts)
      .values({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        company: parsed.data.company,
      })
      .returning();

    res.status(201).json(inserted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to create contact' });
  }
});

app.delete('/api/contacts/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid id' });
    }

    const deleted = await db
      .delete(savedContacts)
      .where(eq(savedContacts.id, id))
      .returning();

    if (deleted.length === 0) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete contact' });
  }
});

async function start() {
  try {
    await initDb();
    app.listen(port, () => {
      console.log(`Server listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to start server', error);
    process.exit(1);
  }
}

void start();

