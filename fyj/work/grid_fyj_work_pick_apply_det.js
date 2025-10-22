Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_pick_state = Jxstar.findComboData('fyj_pick_state');

	var cols = [
	{col:{header:'货品编码', width:154, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:171, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:163, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:166, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_type',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_type_name',type:'string'}},
	{col:{header:'单位', width:51, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_unit',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_type_code',type:'string'}},
	{col:{header:'库存可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'*申请数量', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_pick_apply_det__fyj_apply_num',type:'float'}},
	{col:{header:'领料状态', width:100, sortable:true, align:'center',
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
	{col:{header:'备注', width:185, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_work_pick_apply_det__fyj_memo',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_src_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_det_id',type:'string'}},
	{col:{header:'申请单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_apply_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_id',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_type_id',type:'string'}},
	{col:{header:'已领料数', width:100, sortable:true, hidden:true, defaultval:'0', align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_pick_apply_det__fyj_yet_num',type:'float'}},
	{col:{header:'未领料数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_pick_apply_det__fyj_not_num',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_work_pick_apply_det'
	};
	
	
	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    var form = JxUtil.getParentForm(grid);
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_work_pick_apply_det__fyj_apply_num') {
            var fyj_apply_num = e.record.get('fyj_work_pick_apply_det__fyj_apply_num'); //出库数量
            if (parseFloat(fyj_apply_num) <= 0) {
                JxHint.alert(jx.project.tip49); //出库数量填写有误
                e.record.set('fyj_work_pick_apply_det__fyj_apply_num', ''); //出库数量
                return false;
            } else {
                e.record.set('fyj_work_pick_apply_det__fyj_not_num', fyj_apply_num);
            }
        }
    });
};
config.eventcfg = {
    dataImportParam: function (srcNodeId) {
		var pform = JxUtil.getParentForm(this.grid);
		var fyj_work_id = pform.get('fyj_work_pick_apply__fyj_work_id');
        var options = {
            whereSql: 'fyj_work_order_pick.fyj_work_id = ?',
            whereValue: fyj_work_id,
            whereType: 'string'
        };
        return options;
    }
}
		
	return new Jxstar.GridNode(config);
}