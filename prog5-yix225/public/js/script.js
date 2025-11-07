$(document).ready(function () {
    // initialize the table
    artistDropdown();

    $("#searchform").submit(function (event) {
        event.preventDefault();
        var artist = $("#artistDropdown").val();
        var title = $("#keywordTextbox").val();
        var songsPerPage = $("#songsPerPageDropdown").val();
        var offset = 0;
        searchSongs(artist, title, songsPerPage, offset);
    });

    $("#prevButton").click(function () {
        var title = $("#keywordTextbox").val();
        var artist = $("#artistDropdown").val();
        var songsPerPage = $("#songsPerPageDropdown").val();
        var offset = parseInt($("#offset").val());
        offset -= parseInt(songsPerPage);
        if (offset < 0) {
            offset = 0;
        }
        searchSongs(artist, title, songsPerPage, offset);
    });

    $("#nextButton").click(function () {
        var title = $("#keywordTextbox").val();
        var artist = $("#artistDropdown").val();
        var songsPerPage = $("#songsPerPageDropdown").val();
        var offset = parseInt($("#offset").val());
        offset += parseInt(songsPerPage);
        searchSongs(artist, title, songsPerPage, offset);
        
    });

    function artistDropdown() {
        $.get("/artists", function (data) {
            $("#artistDropdown").html('<option value="" selected>(none)</option>');
            data.forEach(function (item) {
                $("#artistDropdown").append(`<option value="${item}">${item}</option>`);
            });
        });
    }

    function searchSongs(artist, title, songsPerPage, offset) {
        $.get("/search", { artist: artist, keyword: title }, function (data) {
            updateTable(data, offset, songsPerPage);
            updateSongCount(offset, data.length);
        });
    }

    function updateTable(songs, startIndex, numPerPage) {
        var html = "";
        var endIndex = Math.min(startIndex + parseInt(numPerPage), songs.length);
        for (var i = startIndex; i < endIndex; i++) {
            var song = songs[i];
            var currentIdex = i + 1;
            var rowClass = song.numone ? "numone" : "";
            html += `<tr class="${rowClass}">`;
            html += `<td>${currentIdex}</td>`;
            html += `<td>${song.artist}</td>`;
            html += `<td>${song.title}</td>`;
            html += `</tr>`;
        }
        $("#result").html(html);
    }

    function updateSongCount(startIndex, totalSongs) {
        var endIndex = Math.min(startIndex + parseInt($("#songsPerPageDropdown").val()), totalSongs);
        $("#songCount").text(`Showing songs ${startIndex + 1} to ${endIndex} out of ${totalSongs}`);
        $("#offset").val(startIndex);
        $("#totalSongs").val(totalSongs);

        if (startIndex === 0) {
            $("#prevButton").prop("disabled", true);
        } else {
            $("#prevButton").prop("disabled", false);
        }

        if (startIndex + parseInt($("#songsPerPageDropdown").val()) >= totalSongs) {
            $("#nextButton").prop("disabled", true);
        } else {
            $("#nextButton").prop("disabled", false);
        }

    }
}
);

