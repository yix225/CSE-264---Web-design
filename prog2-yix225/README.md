CSE 264 – Web Systems Programming, Spring 2024
Programming Assignment
Creating a “15 Puzzle”
Due: Wednesday, February 14th, 11:59pm
● Objective
To get some experience manipulating a web page through the DOM using Javascript.
● Instructions
You will be creating a web page for playing the 15 Puzzle: (https://en.wikipedia.org/wiki/
15_puzzle).

The puzzle is a 4 x 4 grid which starts out with the numbers 1-15 in it's first 15 cells and it's last
cell blank. Clicking the Reset button at any time will return the puzzle to this state. Clicking the
Scramble button will (somewhat randomly) rearrange the numbers in the grid. The user solves
the puzzle by moving the numbers back into the starting position, one at a time. This is done
by clicking a number adjacent to the blank square. This will cause the selected cell and the
blank cell to change places. In this manner the player can rearrange the cells in the grid. When
the cells are moved back into their original positions (ie. the puzzle is solved), the grid turns to
some color of your choice to indicate that the puzzle is solved.
All the coding needs to be your own work.
Steps
1. Use the link on Coursesite to download the starting repository and unzip it. Change the
folder name from prog2 to prog2-<email> where <email> is your email id (eg. prog2-jaf207).
Everything goes in this folder.
2. The file puzzle.html contains a skeleton html page. Add an html comment at the top of the
page with your name, email, class number and assignment number/name. Do a git add and
commit. As always, make sure to use a comment with the commit.
3. Place a 4 x 4 table on the page along with two buttons approximately as shown above. You
may either hard code the table on the html page or generate it using Javascript. The table
and the buttons must be contained within a div that is centered on the html page and has a
different background color from the rest of the page. Put all your styles in the styles.css file.

4. Place the numbers 1-15 in the table as shown above. Each number must be centered, with
the approximate padding shown.
5. Attach an event handler to the onclick event of each cell in the grid that:
1. Checks to see if the clicked cell is adjacent to the blank cell.
2. If it isn’t, do nothing.
3. If it is, swap the contents of the blank cell and the clicked cell.
4. If you swapped the two cells then check to see if the puzzle is solved. If it is, then
turn the grid to your chosen color.
5. Put all your Javascript code in the scripts.js file.
6. Create and attach an event handler to the Reset button that restores the grid to the state it is
in step 4. Do a git add and commit (with comment).
7. Create and attach an event handler to the Scramble button that scrambles the numbers in
the grid. Do a git add and git commit. NB:
1. You cannot just randomly rearrange the numbers in the grid, since the solution can
only be reached from some initial arrangements and not from others. You might be
creating a puzzle that can’t be solved! I would recommend that you simulate the
clicking of cells in the grid to scramble it in the same way you click them to solve it.
2. You will need to move the contents of the cells, not the cell objects themselves.
8. Test the program:
1. Run the puzzle
2. Click the Scramble button to scramble the grid.
3. Solve the puzzle by clicking the squares.
4. Make sure the puzzle turns color when solved.
5. Make sure the Reset button resets the puzzle to its start state.
9. Git add and commit your final version, zip up the folder and use the provided link to submit
to coursesite.