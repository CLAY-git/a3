config.eventcfg = {
    setCommit: function () {
		var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var r = confirm("此操作不可逆，请谨慎处理，确认对数据表进行更新？");
        if (r == true) {
            var params = 'funid=fyj_base_info_len_set&pagetype=editgrid&eventcode=setCommit';
			for (var i = 0; i < records.length; i++) {
				params += '&keyIds=' + records[i].get('fyj_base_info_len_set__fyj_set_id');
			}
			var hdcall = function(){
				self.grid.getStore().reload();
			}
            //发送请求
            Request.postRequest(params, hdcall);
        }
    }
}
