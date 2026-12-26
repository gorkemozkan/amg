# C180 guide

An interactive owner's manual for the Mercedes-Benz W204 C180 Kompressor with
the AMG sport package. Explore the car part by part in 3D, and keep its service
history, issues, tasks and costs linked to those parts.

It starts empty, so anyone with this car can use it for their own. The interface
is in Turkish; the code is in English.

![Pistons highlighted inside the see-through engine block](docs/screenshots/pistons.jpg)

| Planetary gear sets | Supercharger |
| --- | --- |
| ![Planetary gear sets inside the see-through gearbox](docs/screenshots/planetary-gears.jpg) | ![Supercharger rotors and drive belt](docs/screenshots/supercharger.jpg) |
| **Timing chain** | **Thermostat** |
| ![Timing chain around the crank and cam sprockets](docs/screenshots/timing-chain.jpg) | ![Thermostat with a linked issue and task](docs/screenshots/thermostat.jpg) |

The records in the screenshots are made up.

## What it does

- **Parts guide:** 87 parts in 12 systems. Each one says what it does, how it
  fails and what has been done to it on your car.
- **X-ray:** see through the body and zoom in on any part, isolate a system, or
  colour the parts by status.
- **Moving close-ups:** engine, gearbox, brakes and suspension, cooling, and
  exhaust. Run them, take them apart, and follow the air, oil, coolant and power.
- **Records:** services, issues, tasks, costs and price notes, each linked to
  the parts it concerns.
- **Service brief:** a printable summary of open issues for the workshop.
- **Backup:** download all records as a JSON file and restore them later.

## Getting started

You need Node.js 22 and pnpm.

```bash
git clone https://github.com/gorkemozkan/amg.git
cd amg
pnpm install
pnpm dev
```

Open http://localhost:3000. On the first visit you can:

- enter your car's details (**Aracını tanıt**) and its mileage
  (**Kilometreyi gir**),
- look around with made-up records (**Örnek kayıtlarla dene**), or
- restore a backup from the **Yedekleme** menu at the bottom left.

To clear the made-up records, choose **Tüm kayıtları sil** in the same menu.

### Your data

Records stay in your browser's local storage. There is no account and no server
database. Clearing the browser's data deletes them, so download a backup now and
then. Backups contain your plate and VIN: do not commit them. The default backup
file name and the `private/` folder are already in `.gitignore`.

## Accuracy

- Shapes, sizes and positions in the 3D model are approximate. Do not use them
  for measuring or repairs.
- The gearbox model assumes the five-speed 722.6 automatic. Check which one your
  car has.
- Values marked **Teyit edilecek** ("to be confirmed") have not been checked
  against a Mercedes-Benz source. Check them for your VIN before ordering parts.

This is a personal project, not affiliated with Mercedes-Benz.

## Development

| Command          | What it does                     |
| ---------------- | -------------------------------- |
| `pnpm dev`       | Start the development server     |
| `pnpm build`     | Create a production build        |
| `pnpm test`      | Run the unit tests               |
| `pnpm lint`      | Check formatting and lint rules  |
| `pnpm format`    | Fix formatting and lint problems |
| `pnpm typecheck` | Check types                      |

Built with Next.js, React, TypeScript, React Three Fiber, Tailwind CSS,
shadcn/ui, Zustand and Zod.

```
src/
  app/          routes, composition only
  components/   layout, shared pieces, ui/ (shadcn)
  data/         schemas, starter and example data, parts catalog, derived values
  features/     one folder per area of the interface
  lib/          formatting helpers
  scene/        the 3D car: canvas, camera, body, models, close-ups
```

- `src/data/vehicle-store.ts` is the only module that knows where records live.
  They start from `starter-data.ts`; `example-data.ts` holds the made-up car.
- `src/data/actions.ts` holds every write. Forms call these functions and never
  touch the store directly.
- `src/data/parts/` has one file per vehicle system. Records can only refer to
  part ids that exist there. The status of a part is derived from its records
  and never stored.
- Technical values carry a `verified` flag. Keep it `false` until the value is
  checked against a Mercedes-Benz source.
- `src/scene/models/` has a model for every part; a part without one does not
  compile. Units are metres: +x is the car's left, +y up and +z the front.
- `src/scene/body/` shapes the body as one surface (`skin.ts`) and cuts the
  panels, windows and lamps out of it.
- `src/scene/close-up/` holds what the close-ups share. The motion itself is
  computed in plain, tested modules such as `engine/kinematics.ts` and
  `drivetrain/gearbox.ts`.
