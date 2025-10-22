Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'序列号', width:331, sortable:true}, field:{name:'fyj_barcode_list__fyj_sn_code',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_list_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'barcode_list_replenish'
	};
	
	
	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    event.on('afterimport', function (e, retData) {
        var self = this;
        if (Ext.isEmpty(retData) || retData.data.length == 0)
            return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ',';
        }
        var params = '';
        if (retData.destFunId == 'fyj_order_sn_replenish') {
            params = 'funid=fyj_order_sn_replenish&newkeyid=' + newkeyid + '&table=fyj_work_replenish_det&main_id=fyj_replenish_id&pagetype=grid&eventcode=upSrcId';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
                var src_grid = window.grid;
                src_grid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
};
		
	return new Jxstar.GridNode(config);
}