import sqlite3
THEMES = [["neon-galaxy", "Neon Galaxy"], ["cyber-city", "Cyber City"], ["pink-festival", "Pink Festival"], ["tropical-party", "Tropical Party"], ["rainbow-world", "Rainbow World"], ["royal-ballroom", "Royal Ballroom"], ["space-galaxy", "Space Galaxy"], ["tokyo-night", "Tokyo Night"], ["magic-forest", "Magic Forest"], ["lava-arena", "Lava Arena"], ["underwater-world", "Underwater World"], ["candy-land", "Candy Land"], ["aurora-dream", "Aurora Dream"], ["sunset-beach", "Sunset Beach"], ["crystal-palace", "Crystal Palace"]]
def seed(path):
    con = sqlite3.connect(path)
    con.executemany('INSERT OR IGNORE INTO themes (slug, name) VALUES (?, ?)', THEMES)
    con.commit(); con.close()
