Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_pick_state = Jxstar.findComboData('fyj_pick_state');

	var cols = [
	{col:{header:'领料状态', width:65, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pick_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pick_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pick_state.length; i++) {
				if (Datafyj_pick_state[i][0] == value)
					return Datafyj_pick_state[i][1];
			}
		}}, field:{name:'fyj_work_pick_apply_det__fyj_pick_state',type:'string'}},
	{col:{header:'申请单号', width:140, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_apply_code',type:'string'}},
	{col:{header:'生产单号', width:156, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_work_code',type:'string'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_sales_user',type:'string'}},
	{col:{header:'货品编码', width:142, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:184, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:124, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:132, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:38, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_unit',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_type_code',type:'string'}},
	{col:{header:'库存可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'申请数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_pick_apply_det__fyj_apply_num',type:'float'}},
	{col:{header:'已领料数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_pick_apply_det__fyj_yet_num',type:'float'}},
	{col:{header:'未领料数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_pick_apply_det__fyj_not_num',type:'float'}},
	{col:{header:'备注', width:146, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_memo',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_det_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_src_id',type:'string'}},
	{col:{header:'申请单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_apply_id',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_type_id',type:'string'}},
	{col:{header:'生产单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply__fyj_work_id',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_sn',type:'string'}},
	{col:{header:'采购单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product_cfg__fyj_pur_price',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_work_pick_apply_det_qry'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}