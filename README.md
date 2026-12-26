# C180 guide

An interactive owner's manual for the Mercedes-Benz W204 C180 Kompressor with
the AMG sport package. Explore the car part by part in 3D, and keep its service
history, issues, tasks and costs linked to those parts.

It starts empty, so anyone with this car can use it for their own. The interface
comes in English and Turkish.

![Pistons highlighted inside the see-through engine block](docs/screenshots/pistons.jpg)

| Planetary gear sets | Supercharger |
| --- | --- |
| ![Planetary gear sets inside the see-through gearbox](docs/screenshots/planetary-gears.jpg) | ![Supercharger rotors and drive belt](docs/screenshots/supercharger.jpg) |
| **Timing chain** | **Thermostat** |
| ![Timing chain around the crank and cam sprockets](docs/screenshots/timing-chain.jpg) | ![Thermostat with a linked issue and task](docs/screenshots/thermostat.jpg) |

The records in the screenshots are made up.

## What it does

- **Parts guide:** 88 parts in 12 systems. Each one says what it does, how it
  fails and what has been done to it on your car.
- **X-ray:** see through the body and zoom in on any part, isolate a system, or
  colour the parts by status.
- **Moving close-ups:** engine, gearbox, brakes and suspension, cooling, and
  exhaust. Run them, take them apart, and follow the air, oil, coolant and power.
- **Records:** services, issues, tasks, costs and price notes, each linked to
  the parts it concerns.
- **Share an issue:** send your mechanic a link with the symptoms, photos, videos
  and timeline of one issue. It hides your plate, VIN and costs.
- **AI agents:** connect Claude Code or another agent through MCP. It can look up
  your records and add services, issues, tasks, photos and videos.
- **Service brief:** a printable summary of open issues for the workshop.
- **Backup:** download all records as a JSON file and restore them later.
- **Sync (optional):** sign in to see the same records on every device.

## Getting started

You need Node.js 22 and pnpm.

```bash
git clone https://github.com/gorkemozkan/amg.git
cd amg
pnpm install
pnpm dev
```

Open http://localhost:3000. On the first visit you can:

- enter your car's details (**Add your car**) and its mileage
  (**Enter mileage**),
- look around with made-up records (**Try example records**), or
- restore a backup from the **Backup** menu at the bottom left.

To clear the made-up records, choose **Delete all records** in the same menu.

The app opens in your browser's language. You can switch it at the bottom left.
Your own records stay in the language you wrote them in.

### Your data

Records stay in your browser's local storage unless you connect a database.
Clearing the browser's data deletes them, so download a backup now and then.
Backups contain your plate and VIN: do not commit them. The default backup file
name and the `private/` folder are already in `.gitignore`.

### Use it on several devices

With a free [Supabase](https://supabase.com) project, the records live in your
account and every device shows the same ones.

1. Create a project and run the files in `supabase/migrations` in the SQL Editor,
   oldest first. With the Supabase CLI, `supabase link` and `supabase db push` do
   the same.
2. Under **Authentication > Users**, add a user for yourself. Then turn off
   **Allow new users to sign up** in the sign-in settings.
3. Copy `.env.example` to `.env.local`, fill in the values and restart the app.
4. Choose **Sign in** at the bottom left. The first time, the records in your
   browser are copied to your account.

### Share an issue with your mechanic

Once you are signed in, each issue takes photos and videos (up to 50 MB each) and
has a **Share with mechanic** button. The link needs two more things:

- `SUPABASE_SECRET_KEY` in the environment. Only the server reads it; never put it
  in a variable that starts with `NEXT_PUBLIC_`.
- A public address. Host the app, for example on [Vercel](https://vercel.com),
  with the same three variables.

Anyone with the link can open the page until you choose **Stop sharing**. Photo and
video addresses already opened keep working for up to two hours after that. Files
are not part of a backup.

### Let AI agents keep the records

The app includes an [MCP](https://modelcontextprotocol.io) server at `/api/mcp`. It
needs the account and `SUPABASE_SECRET_KEY` from above. A public address is only
needed for agents that run on other computers.

1. Sign in, open the menu with your email at the bottom left and choose
   **AI agents**.
2. Name the agent and choose **Create key**. The key is shown once.
3. Copy the command for Claude Code, which looks like this:

   ```bash
   claude mcp add --transport http c180 https://your-app.example/api/mcp --header "Authorization: Bearer YOUR_KEY"
   ```

Other clients need the same address and header. Clients that only accept OAuth,
such as custom connectors on claude.ai, cannot connect yet.

An agent can read, change and delete all your records, so give keys only to tools
you trust. **Remove access** ends a key at once.

### Privacy

Row level security keeps each account's records private, also when someone else
has the public key.
