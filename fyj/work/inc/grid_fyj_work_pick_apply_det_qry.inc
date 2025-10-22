config.eventcfg = {
    work_replenish: function(){
        var self = this;
        var det_ids = '';
        var records = this.grid.getSelectionModel().getSelections();
        if (records == null || records.length == 0){
			JxHint.alert(jx.project.tip144);
			return;
		}
        for (var i = 0; i < records.length; i++) {
            var det_id = records[i].get('fyj_work_pick_apply_det__fyj_det_id');
			det_ids += '&keyid=' + det_id
            var fyj_pick_state = records[i].get('fyj_work_pick_apply_det__fyj_pick_state');
            if (fyj_pick_state == '3'){
                JxHint.alert(jx.project.tip145);
                return false;
            }
        }
        var params = 'funid=fyj_work_pick_apply_det_qry' + det_ids;
        params += '&pagetype=grid&eventcode=work_replenish';
        var endcall = function(data) {
            var where_sql = data.where_sql;
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_work_replenish';
                var pageParam = {
                    //pageType: 'form',
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                    // showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
			//重新加载数据
			self.grid.getStore().reload();
		};
        Request.postRequest(params, endcall);
    },
    work_replenish_back:function(){
        var self = this;
        var det_ids = '';
        var records = this.grid.getSelectionModel().getSelections();
        if (records == null || records.length == 0){
			JxHint.alert(jx.project.tip144);
			return;
		}
        for (var i = 0; i < records.length; i++) {
            var det_id = records[i].get('fyj_work_pick_apply_det__fyj_det_id');
			det_ids += '&keyid=' + det_id
            var fyj_pick_state = records[i].get('fyj_work_pick_apply_det__fyj_pick_state');
            if (fyj_pick_state == '1'){
                JxHint.alert(jx.project.tip146);
                return false;
            }
        }
        var params = 'funid=fyj_work_pick_apply_det_qry' + det_ids;
        params += '&pagetype=grid&eventcode=work_replenish_back';
        var endcall = function(data) {
            var where_sql = data.where_sql;
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_work_replenish_back';
                var pageParam = {
                    //pageType: 'form',
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                    // showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
			//重新加载数据
			self.grid.getStore().reload();
		};
        Request.postRequest(params, endcall);
    }
}

var storeNumrenderTask = function (val, metaData, record) {
    var id = record.get('fyj_work_pick_apply_det__fyj_apply_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'21\',\'' + id + '\')">' + val + '</a>';
    return html;
};

var showWorkOrder = function(val, metaData, record){
    var id = record.get('fyj_work_pick_apply__fyj_work_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'7\',\'' + id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_work_pick_apply__fyj_apply_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
    if (cols[i].field.name == 'fyj_work_pick_apply__fyj_work_code') {
        cols[i].col.renderer = showWorkOrder;
    }
}