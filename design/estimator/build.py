"""Build with Blender in background mode: blender -b -t 4 -P design/estimator/build.py."""
from pathlib import Path
from math import radians
import bpy

root = Path(__file__).resolve().parents[2]
output = root / "public/assets/estimator"


def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def material(name, color, roughness=0.65, metal=0):
    result = bpy.data.materials.new(name)
    result.diffuse_color = (*color, 1)
    result.use_nodes = True
    shader = result.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = result.diffuse_color
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Metallic"].default_value = metal
    return result


def group(name, at=(0, 0, 0), parent=None):
    result = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(result)
    result.parent = parent
    result.location = at
    return result


def box(name, size, at, surface, parent, bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1)
    obj = bpy.context.object
    obj.name = name
    obj.parent = parent
    obj.location = at
    obj.dimensions = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(surface)
    if bevel:
        edge = obj.modifiers.new("Rounded edges", "BEVEL")
        edge.width = bevel
        edge.segments = 2
        obj.modifiers.new("Face normals", "WEIGHTED_NORMAL")
    return obj


def oval(name, size, at, surface, parent):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.5)
    obj = bpy.context.object
    obj.name = name
    obj.parent = parent
    obj.location = at
    obj.scale = size
    obj.data.materials.append(surface)
    for face in obj.data.polygons:
        face.use_smooth = True
    return obj


def export(name):
    bpy.ops.wm.save_as_mainfile(filepath=str(root / "design/estimator" / f"{name}.blend"))
    bpy.ops.export_scene.gltf(filepath=str(output / f"{name}.glb"), export_format="GLB",
                             export_apply=True, export_animation_mode="NLA_TRACKS")


clear()
roof = group("Roof")
roof_tile = material("Clay Tile", (0.27, 0.084, 0.044))
fascia = material("Fascia", (0.72, 0.56, 0.39))
trim = material("Painted Trim", (0.78, 0.69, 0.54))
glass = material("Window Glass", (0.055, 0.15, 0.19), 0.25)
stucco = material("Chimney Stucco", (0.72, 0.5, 0.31))
stone = material("Concrete", (0.31, 0.28, 0.24))
steel = material("Scaffold Steel", (0.25, 0.32, 0.36), 0.31, 0.66)
timber = material("Scaffold Deck", (0.41, 0.24, 0.11))

for side in (-1, 1):
    slab = box("Roof pitch", (1, 0.57, 0.045), (0, side * 0.23, 0.15), roof_tile, roof, 0.014)
    slab.rotation_euler.x = radians(-side * 26)
    for row in range(4):
        y = side * (0.06 + row * 0.116)
        lip = box("Tile course", (1.005, 0.021, 0.018), (0, y, 0.274 - abs(y) * 0.49), roof_tile, roof, 0.005)
        lip.rotation_euler.x = radians(-side * 26)
    box("Eave", (1.014, 0.05, 0.06), (0, side * 0.47, 0.024), fascia, roof, 0.008)
box("Ridge cap", (1.02, 0.057, 0.04), (0, 0, 0.282), roof_tile, roof, 0.016)

chimney = group("Chimney")
box("Chimney shaft", (0.28, 0.30, 0.58), (0, 0, 0.29), stucco, chimney, 0.011)
box("Chimney cap", (0.33, 0.35, 0.045), (0, 0, 0.59), stone, chimney, 0.008)
box("Flue", (0.16, 0.17, 0.035), (0, 0, 0.62), roof_tile, chimney, 0.005)
window = group("Window")
box("Surround", (0.42, 0.055, 0.45), (0, 0, 0), trim, window, 0.018)
box("Inset glass", (0.336, 0.018, 0.36), (0, -0.033, 0), glass, window, 0.009)
box("Mullion", (0.018, 0.035, 0.36), (0, -0.04, 0), trim, window)
box("Sash", (0.34, 0.035, 0.018), (0, -0.04, 0), trim, window)
box("Sill", (0.46, 0.10, 0.038), (0, -0.02, -0.229), trim, window, 0.008)
foundation = group("Foundation")
box("Foundation trim", (1, 0.49, 0.13), (0, 0, 0.035), stone, foundation, 0.015)
scaffold = group("Scaffold")
box("Deck", (1, 0.56, 0.045), (0, -0.55, 0.98), timber, scaffold, 0.005)
for x in (-0.47, 0.47):
    for y in (-0.78, -0.30):
        box("Upright", (0.024, 0.026, 1.04), (x, y, 0.49), steel, scaffold, 0.004)
for z in (0.26, 0.64):
    box("Rail", (0.95, 0.023, 0.024), (0, -0.78, z), steel, scaffold, 0.004)
export("house")

clear()
worker = group("Worker")
blue = material("Work Shirt", (0.026, 0.22, 0.46))
denim = material("Work Pants", (0.033, 0.052, 0.074))
leather = material("Leather", (0.16, 0.092, 0.049))
skin = material("Skin", (0.48, 0.26, 0.14))
cap = material("Cap", (0.46, 0.36, 0.21))
sole = material("Boot Soles", (0.031, 0.028, 0.024))
steel = material("Tool Steel", (0.55, 0.59, 0.61), 0.28, 0.75)
roller = material("Roller Sleeve", (0.79, 0.64, 0.40))
oval("Shirt", (0.26, 0.17, 0.32), (0, 0, 0.45), blue, worker)
oval("Waist", (0.21, 0.16, 0.15), (0, 0, 0.32), denim, worker)
oval("Neck", (0.079, 0.075, 0.11), (0, 0, 0.592), skin, worker)
oval("Head", (0.139, 0.142, 0.167), (0, 0, 0.674), skin, worker)
oval("Nose", (0.039, 0.051, 0.048), (0, 0.07, 0.665), skin, worker)
oval("Cap crown", (0.165, 0.168, 0.082), (0, -0.008, 0.728), cap, worker)
oval("Cap brim", (0.143, 0.13, 0.018), (0, 0.078, 0.711), cap, worker)
for index, x in enumerate((-0.064, 0.064)):
    leg = group(f"Leg_{index}", (x, 0, 0.3), worker)
    oval("Trouser leg", (0.104, 0.116, 0.29), (0, 0, -0.113), denim, leg)
    box("Boot", (0.092, 0.154, 0.079), (0, 0.03, -0.245), leather, leg, 0.016)
    box("Sole", (0.099, 0.16, 0.019), (0, 0.029, -0.283), sole, leg, 0.008)
    oval("Ear", (0.031, 0.038, 0.041), (x, 0, 0.66), skin, worker)
oval("Left sleeve", (0.082, 0.11, 0.18), (-0.119, 0.015, 0.485), blue, worker)
oval("Left wrist", (0.05, 0.06, 0.15), (-0.132, 0.04, 0.37), skin, worker)
arm = group("Working_arm", (0.111, 0.028, 0.532), worker)
oval("Right sleeve", (0.083, 0.15, 0.096), (0, 0.052, 0), blue, arm)
oval("Right forearm", (0.061, 0.154, 0.063), (0.005, 0.151, 0.012), skin, arm)
oval("Right hand", (0.061, 0.052, 0.067), (0.005, 0.23, 0.016), skin, arm)
trowel = group("Trowel", (0, 0.257, 0.017), arm)
box("Trowel blade", (0.16, 0.013, 0.105), (0, 0.009, 0), steel, trowel, 0.005)
scraper = group("Scraper", (0, 0.257, 0.017), arm)
box("Scraper blade", (0.087, 0.012, 0.071), (0, 0.009, 0), steel, scraper, 0.005)
paint_roller = group("Roller", (0, 0.257, 0.017), arm)
box("Bent roller handle", (0.014, 0.044, 0.062), (-0.076, 0, -0.02), steel, paint_roller, 0.004)
oval("Roller sleeve", (0.175, 0.051, 0.051), (0, 0.017, 0.012), roller, paint_roller)
arm.rotation_mode = "XYZ"
for name, poses in {
    "TrowelPass": [(0, 0), (15, -12), (-12, 16), (12, -9), (0, 0)],
    "ScrapeAndFill": [(0, 0), (-17, 12), (11, -15), (-7, 10), (0, 0)],
    "RollerPass": [(0, 0), (24, 2), (-21, -3), (18, -1), (0, 0)],
}.items():
    for frame, (pitch, sweep) in enumerate(poses):
        arm.rotation_euler = (radians(pitch), 0, radians(sweep))
        arm.keyframe_insert(data_path="rotation_euler", frame=1 + frame * 5)
    action = arm.animation_data.action
    action.name = name
    track = arm.animation_data.nla_tracks.new()
    track.name = name
    track.strips.new(name, 1, action)
    arm.animation_data.action = None
bpy.context.scene.frame_set(1)
export("worker")
