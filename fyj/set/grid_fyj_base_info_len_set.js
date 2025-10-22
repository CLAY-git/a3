Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'表名', width:192, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_base_info_len_set__fyj_table_name',type:'string'}},
	{col:{header:'标题名', width:200, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_base_info_len_set__fyj_title_name',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_info_len_set__fyj_set_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_base_info_len_set'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}