Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_out_state = Jxstar.findComboData('fyj_out_state');
	var Datafyj_return_state = Jxstar.findComboData('fyj_return_state');

	var cols = [
	{col:{header:'出货状态', width:83, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_out_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_out_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_out_state.length; i++) {
				if (Datafyj_out_state[i][0] == value)
					return Datafyj_out_state[i][1];
			}
		}}, field:{name:'v_product_borrow_det__fyj_out_state',type:'string'}},
	{col:{header:'归还状态', width:104, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_return_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_return_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_return_state.length; i++) {
				if (Datafyj_return_state[i][0] == value)
					return Datafyj_return_state[i][1];
			}
		}}, field:{name:'v_product_borrow_det__fyj_return_state',type:'string'}},
	{col:{header:'借出单号', width:139, sortable:true}, field:{name:'v_product_borrow_det__fyj_borrow_code',type:'string'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'v_product_borrow_det__fyj_sales_user',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'v_product_borrow_det__fyj_house_name',type:'string'}},
	{col:{header:'借出方', width:100, sortable:true}, field:{name:'v_product_borrow_det__fyj_borrow_trader',type:'string'}},
	{col:{header:'借出方联系人', width:159, sortable:true}, field:{name:'v_product_borrow_det__fyj_borrow_user',type:'string'}},
	{col:{header:'借出方联系方式', width:194, sortable:true}, field:{name:'v_product_borrow_det__fyj_borrow_phone',type:'string'}},
	{col:{header:'货品编码', width:144, sortable:true}, field:{name:'v_product_borrow_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:187, sortable:true}, field:{name:'v_product_borrow_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:136, sortable:true}, field:{name:'v_product_borrow_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'v_product_borrow_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:45, sortable:true}, field:{name:'v_product_borrow_det__fyj_unit',type:'string'}},
	{col:{header:'仓库可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_product_borrow_det__fyj_out_use_num',type:'float'}},
	{col:{header:'数量', width:123, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_product_borrow_det__fyj_borrow_num',type:'float'}},
	{col:{header:'未归还数量', width:131, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_product_borrow_det__fyj_not_num',type:'float'}},
	{col:{header:'已归还数量', width:138, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_product_borrow_det__fyj_yet_num',type:'float'}},
	{col:{header:'单价', width:108, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_product_borrow_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:83, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_product_borrow_det__fyj_money',type:'float'}},
	{col:{header:'库位名称', width:100, sortable:true}, field:{name:'v_product_borrow_det__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'v_product_borrow_det__fyj_batch_code',type:'string'}},
	{col:{header:'生产日期', width:128, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_product_borrow_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:147, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_product_borrow_det__fyj_invalid_date',type:'date'}},
	{col:{header:'备注', width:155, sortable:true}, field:{name:'v_product_borrow_det__fyj_det_memo',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'v_product_borrow_det__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:135, sortable:true}, field:{name:'v_product_borrow_det__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_product_borrow_det__fyj_edit_date',type:'date'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'v_product_borrow_det__fyj_location_code',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'v_product_borrow_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'v_product_borrow_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'v_product_borrow_det__fyj_use_shelf',type:'string'}},
	{col:{header:'库存单位数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_product_borrow_det__fyj_num_store',type:'float'}},
	{col:{header:'库存单位', width:100, sortable:true, hidden:true}, field:{name:'v_product_borrow_det__fyj_store_unit',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_product_borrow_det__fyj_location_id',type:'string'}},
	{col:{header:'借出单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_product_borrow_det__fyj_borrow_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_product_borrow_det__fyj_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_product_borrow_det__fyj_product_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_product_borrow_det__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_product_borrow_det__fyj_edit_deptid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_borrow_qry'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_borrow_id = record.get('fyj_product_borrow_det__fyj_borrow_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showProductBorrow( \''+ fyj_borrow_id +'\')">'+ val +'</a>';
     return html;
};

// cols  所有列  cols[i].field.name 列名
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_borrow__fyj_borrow_code' ) {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}

config.eventcfg = {
    createReturn: function(){
        var self = this;	
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var endcall = function(data) {
             var nodeId='fyj_product_return';
            var pageParam = {
                pageType: 'form', 
                whereSql: 'fyj_product_return.fyj_return_id = ?',
                whereValue: data.fyj_return_id,
                whereType: 'string',
                showType: 'grid'
            };
            Jxstar.createNode(nodeId, pageParam);
            self.grid.getStore().reload();
		};
        //发送请求
        var params = 'funid=fyj_product_borrow_qry&eventcode=createReturn';
        for (var i = 0; i < records.length; i++) { 
            params += '&keyid='+records[i].get('v_product_borrow_det__fyj_det_id'); 
            var fyj_return_state = records[i].get('v_product_borrow_det__fyj_return_state');
            if(fyj_return_state == '2'){
                JxHint.alert(jx.project.tip93);//已归还的借出明细不允许生成归还单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    }
}
		
	return new Jxstar.GridNode(config);
}