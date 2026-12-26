# amg

An interactive owner's manual for the Mercedes-Benz W204 C180 Kompressor with
the AMG sport package. Explore the car part by part in 3D, and keep its service
history, issues, tasks and costs linked to those parts.

![Pistons highlighted inside the see-through engine block](docs/screenshots/pistons.jpg)

| Planetary gear sets | Supercharger |
| --- | --- |
| ![Planetary gear sets inside the see-through gearbox](docs/screenshots/planetary-gears.jpg) | ![Supercharger rotors and drive belt](docs/screenshots/supercharger.jpg) |
| **Timing chain** | **Thermostat** |
| ![Timing chain around the crank and cam sprockets](docs/screenshots/timing-chain.jpg) | ![Thermostat with a linked issue and task](docs/screenshots/thermostat.jpg) |

## Your data

Records stay in your browser's local storage unless you connect a database.
Clearing the browser's data deletes them, so download a backup now and then.
Backups contain your plate and VIN: do not commit them. The default backup file
name and the `private/` folder are already in `.gitignore`.

## Use it on several devices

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

## Share an issue with your mechanic

Once you are signed in, each issue takes photos and videos (up to 50 MB each) and
has a **Share with mechanic** button. The link needs two more things:

- `SUPABASE_SECRET_KEY` in the environment. Only the server reads it; never put it
  in a variable that starts with `NEXT_PUBLIC_`.
- A public address. Host the app, for example on [Vercel](https://vercel.com),
  with the same three variables.

Anyone with the link can open the page until you choose **Stop sharing**. Photo and
video addresses already opened keep working for up to two hours after that. Files
are not part of a backup.

## Let AI agents keep the records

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

## Privacy

Row level security keeps each account's records private, also when someone else
has the public key.
