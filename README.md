# Forged

An interactive owner's manual for the Mercedes-Benz W204 C180 Kompressor with
the AMG sport package. Explore the car part by part in 3D, and keep its service
history, issues, tasks and costs linked to those parts.

![Pistons highlighted inside the see-through engine block](docs/screenshots/pistons.jpg)

## See inside the car

The parts guide covers 88 parts in 12 systems. Pick one in the 3D view, in the
list or by searching, and the camera flies to it. Below the car you read what
the part does, how it fails and everything you have recorded about it.

X-ray makes the rest of the car see-through, **Isolate** hides it, and
**Status** colours every part by its condition: open issue, work pending or
already serviced.

| Planetary gear sets | Supercharger |
| --- | --- |
| ![Planetary gear sets inside the see-through gearbox](docs/screenshots/planetary-gears.jpg) | ![Supercharger rotors and drive belt](docs/screenshots/supercharger.jpg) |
| **Timing chain** | **Thermostat** |
| ![Timing chain around the crank and cam sprockets](docs/screenshots/timing-chain.jpg) | ![Thermostat with a linked issue and task](docs/screenshots/thermostat.jpg) |

## Watch it work

Five close-ups run in slow motion and come apart with a slider:

- **Engine:** pistons, valves, chain and supercharger move together. Follow the
  air and the oil, or see what happens during a cold start.
- **Gearbox and driveline:** choose a gear and see which clutches hold and how
  the power reaches the wheels.
- **Brakes and suspension:** brake, steer and drive over a rough road.
- **Cooling:** raise the temperature until the thermostat opens and the fan
  starts.
- **Exhaust:** follow the gas from the cylinders to the tailpipe.

![Engine close-up with the path of the air through the intercooler](docs/screenshots/engine-air-path.jpg)

## Keep track of the car

The overview shows the mileage, open issues, what comes next and where the money
went.

![Overview with mileage, issues, tasks and monthly costs](docs/screenshots/overview.jpg)

### Issues

Every issue has its own page with the symptom, the likely causes, the
measurements to ask for, photos and videos, and a timeline. Services on the
related parts join the timeline by themselves.

![Issue page with symptom, suspects, timeline and measurements](docs/screenshots/issue.jpg)

Taking the car to a garage? Print a summary for the workshop, or send the
mechanic a link to a single issue. The link opens without an account and leaves
out the licence plate, VIN, workshop names and amounts, unless you wrote them in
the issue yourself.

### To do

Plan the work on a board. Drag a task from **Backlog** to **Done**, filter by
category, and turn a finished task into a service record.

![Task board with four columns](docs/screenshots/tasks.jpg)

### Services and costs

Record what was done, when, at which mileage and for how much. The costs page
adds it up and keeps the prices you have collected for parts you still need.

## Good to know

- The interface comes in English and Turkish.
- It works on a phone as well as on a computer.
- Records stay in your browser, and you can back them up to a file.
- Connect your own Supabase project to sign in on several devices, share issues
  by link and let AI agents keep the records through the built-in MCP server.
